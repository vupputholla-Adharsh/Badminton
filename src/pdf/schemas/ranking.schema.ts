// src/pdf/schemas/ranking.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Ranking extends Document {
  @Prop()
  source: string;

  @Prop({ type: Object })
  data: any;
}

export const RankingSchema = SchemaFactory.createForClass(Ranking);
