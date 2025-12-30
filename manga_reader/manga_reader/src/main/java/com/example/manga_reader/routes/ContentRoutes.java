package com.example.manga_reader.routes;

import com.example.manga_reader.service.UploadGateway;
import org.apache.camel.ProducerTemplate;
import org.apache.camel.builder.RouteBuilder;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

@Component
public class ContentRoutes extends RouteBuilder implements UploadGateway {

    private final ProducerTemplate producerTemplate;

    @Value("${aws.s3.bucket}")
    private String bucket;

    @Value("${aws.s3.baseFolder}")
    private String baseFolder;

    public ContentRoutes(ProducerTemplate producerTemplate) {
        this.producerTemplate = producerTemplate;
    }

    @Override
    public void configure() {
        from("direct:upload-s3")
                .process(e -> {
                    String relativeKey = e.getIn().getHeader("key", String.class);
                    String fullKey = baseFolder + relativeKey;
                    e.getIn().setHeader("CamelAwsS3Key", fullKey);
                })
                .to("aws2-s3://" + bucket + "?amazonS3Client=#s3Client");
    }

    @Override
    public String uploadPdf(MultipartFile file, String title) {
        return upload(file, title, "pdfs", ".pdf");
    }

    @Override
    public String uploadImage(MultipartFile image, String title) {
        return upload(image, title, "images", ".jpg");
    }

    private String upload(MultipartFile file, String title, String folder, String ext) {
        try {
            String cleanTitle = title.replaceAll("\\s+", "_").toLowerCase();

            String relativeKey =
                    folder + "/" +
                            cleanTitle + "_" +
                            System.currentTimeMillis() +
                            ext;

            producerTemplate.sendBodyAndHeader(
                    "direct:upload-s3",
                    file.getBytes(),
                    "key",
                    relativeKey
            );


            return relativeKey;

        } catch (Exception e) {
            throw new RuntimeException("S3 upload failed", e);
        }
    }

    @Override
    public void publishUploadEvent(
            String title,
            String genre,
            String type,
            String pdfUrl,
            String imageUrl
    ) {

    }
}
