package com.example.manga_reader.util;

import com.example.manga_reader.model.ExcelContentRow;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.web.multipart.MultipartFile;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;

public class ExcelParser {

    public static List<ExcelContentRow> parse(MultipartFile excelFile) {

        List<ExcelContentRow> rows = new ArrayList<>();

        try (InputStream is = excelFile.getInputStream();
             Workbook workbook = new XSSFWorkbook(is)) {

            Sheet sheet = workbook.getSheetAt(0);

            for (int i = 1; i <= sheet.getLastRowNum(); i++) {
                Row r = sheet.getRow(i);
                if (r == null) continue;

                ExcelContentRow row = new ExcelContentRow();
                row.setTitle(r.getCell(0).getStringCellValue());
                row.setGenre(r.getCell(1).getStringCellValue());
                row.setType(r.getCell(2).getStringCellValue());
                row.setPdfFile(r.getCell(3).getStringCellValue());
                row.setImageFile(r.getCell(4).getStringCellValue());

                rows.add(row);
            }

        } catch (Exception e) {
            throw new RuntimeException("Excel parsing failed", e);
        }

        return rows;
    }
}
