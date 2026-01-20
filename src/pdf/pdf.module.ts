// src/pdf/pdf.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PdfController } from './pdf.controller';
import { PdfService } from './pdf.service';
import { Ranking, RankingSchema } from './schemas/ranking.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Ranking.name, schema: RankingSchema },
    ]),
  ],
  controllers: [PdfController],
  providers: [PdfService],
})
export class PdfModule {}
