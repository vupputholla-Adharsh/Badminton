// src/pdf/pdf.controller.ts
import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { PdfService } from './pdf.service';

@Controller('ranking')
export class PdfController {
  constructor(private readonly pdfService: PdfService) {}

  @Post('pdfUpload')
  @UseInterceptors(FileInterceptor('pdf', { dest: 'uploads/' }))
  uploadPdf(@UploadedFile() file: Express.Multer.File) {
    return this.pdfService.processPdf(file);
  }
}
