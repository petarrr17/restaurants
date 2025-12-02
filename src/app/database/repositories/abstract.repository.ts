import { Logger } from '@nestjs/common';
import { FilterQuery, Model, Types, SaveOptions, UpdateQuery } from 'mongoose';
import { AbstractDocument } from '../schemas/abstract.schema';

export abstract class AbstractRepository<TDocument extends AbstractDocument> {
  protected abstract readonly logger: Logger;

  constructor(protected readonly model: Model<TDocument>) {}

  async create(
    document: Omit<TDocument, '_id'>,
    options?: SaveOptions,
  ): Promise<TDocument> {
    const createdDocument = new this.model({
      ...document,
      _id: new Types.ObjectId(),
    });

    return (
      await createdDocument.save(options)
    ).toJSON() as unknown as TDocument;
  }

  async findOne(filterQuery: FilterQuery<TDocument>): Promise<TDocument> {
    const document = await this.model.findOne(filterQuery, {}, { lean: true });

    return document as TDocument;
  }

  async find(filterQuery?: FilterQuery<TDocument>): Promise<TDocument[]> {
    const documents = await this.model.find(
      filterQuery || {},
      {},
      { lean: true },
    );

    return documents as TDocument[];
  }

  async count(filterQuery?: FilterQuery<TDocument>): Promise<number> {
    return this.model.countDocuments(filterQuery || {});
  }

  async findOneAndUpdate(
    filterQuery: FilterQuery<TDocument>,
    update: UpdateQuery<TDocument>,
  ): Promise<TDocument | null> {
    const document = await this.model.findOneAndUpdate(filterQuery, update, {
      lean: true,
      new: true,
    });

    if (!document) {
      this.logger.warn(
        `Document not found with filterQuery: ${JSON.stringify(filterQuery)}`,
      );
      return null;
    }

    return document as TDocument;
  }

  async deleteByProperty(
    filterQuery: FilterQuery<TDocument>,
  ): Promise<boolean> {
    const result = await this.model.deleteOne(filterQuery);

    if (result.deletedCount === 0) {
      this.logger.warn(
        `No document was deleted with filterQuery: ${JSON.stringify(filterQuery)}`,
      );

      return false;
    }

    return result.acknowledged;
  }
}
