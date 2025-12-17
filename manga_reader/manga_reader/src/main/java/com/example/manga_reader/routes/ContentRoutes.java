package com.example.manga_reader.routes;


import org.apache.camel.Exchange;
import org.apache.camel.builder.RouteBuilder;
import org.apache.camel.support.DefaultExchange;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import com.example.manga_reader.service.UploadGateway;

@Component
public class ContentRoutes extends RouteBuilder implements UploadGateway {

    @Value("${aws.region}") String region;
    @Value("${aws.s3.bucket}") String bucket;
    @Value("${aws.s3.baseFolder}") String baseFolder;
    @Value("${aws.sns.topicArn}") String topicArn;
    @Value("${aws.sqs.queueArn}") String queueArn;

    @Override
    public void configure() {
        from("direct:upload-to-s3")
                .process(exchange -> {
                    String fileName = exchange.getIn().getHeader("fileName", String.class);
                    exchange.getIn().setHeader("CamelAwsS3Key", baseFolder + fileName);
                })
                .toD("aws2-s3://" + bucket + "?region=" + region + "&useDefaultCredentialsProvider=true")
                .log("Uploaded ${header.fileName} to S3 bucket " + bucket);

        from("direct:notify-sns")
                .toD("aws2-sns://" + topicArn + "?region=" + region + "&useDefaultCredentialsProvider=true")
                .log("SNS notification sent: ${body}");

        from("direct:send-sqs")
                .toD("aws2-sqs://" + queueArn + "?region=" + region + "&useDefaultCredentialsProvider=true")
                .log("SQS message sent: ${body}");
    }

    @Override
    public String uploadToS3(org.springframework.web.multipart.MultipartFile file, String title) {
        try {
            String fileName = title.replaceAll("\\s+", "_") + "_" + System.currentTimeMillis() + ".pdf";
            byte[] bytes = file.getBytes();
            Exchange exchange = new DefaultExchange(getContext());
            exchange.getIn().setBody(bytes);
            exchange.getIn().setHeader("fileName", fileName);
            getContext().createProducerTemplate().send("direct:upload-to-s3", exchange);
            return "https://" + bucket + ".s3." + region + ".amazonaws.com/" + baseFolder + fileName;

        } catch (Exception e) {
            throw new RuntimeException("S3 upload failed", e);
        }
    }

    @Override
    public void publishUploadEvent(String title, String genre, String type, String s3Url) {
        String payload = String.format("{\"title\":\"%s\",\"genre\":\"%s\",\"type\":\"%s\",\"pdfUrl\":\"%s\"}",
                title, genre, type, s3Url);
        getContext().createProducerTemplate().sendBody("direct:notify-sns", payload);
        getContext().createProducerTemplate().sendBody("direct:send-sqs", payload);
    }
}
