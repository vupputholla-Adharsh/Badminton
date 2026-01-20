// src/pdf/pdf.service.ts
import { Injectable } from '@nestjs/common';
import { PDFParser } from 'pdf2json';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Ranking } from './schemas/ranking.schema';

@Injectable()
export class PdfService {
  constructor(
    @InjectModel(Ranking.name)
    private rankingModel: Model<Ranking>,
  ) {}

  extractPdf(filePath: string): Promise<any> {
    return new Promise((resolve, reject) => {
      const pdfParser = new PDFParser();

      pdfParser.on('pdfParser_dataError', err => reject(err));
      pdfParser.on('pdfParser_dataReady', data => resolve(data));

      pdfParser.loadPDF(filePath);
    });
  }

  async processPdf(file: Express.Multer.File) {
    const pdfData = await this.extractPdf(file.path);

    return this.rankingModel.create({
      source: file.originalname,
      data: pdfData,
    });
  }
}
