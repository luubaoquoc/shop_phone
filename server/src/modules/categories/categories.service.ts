import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryCategoryDto } from 'src/modules/categories/dto/query-category.dto';
import { Category } from 'src/modules/categories/entities/category.entity';
import { Repository } from 'typeorm';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '');
}

const allowedSortFields = ['name', 'createdAt'];

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoriesRepository: Repository<Category>,
  ) {}

  async findAll(query: QueryCategoryDto) {
    const { page = 1, limit = 5, search, sortBy, order } = query;

    const qb = this.categoriesRepository
      .createQueryBuilder('category')
      .where('category.deletedAt IS NULL');

    if (search) {
      qb.andWhere('category.name LIKE :search', { search: `%${search}%` });
    }

    if (sortBy) {
      if (!allowedSortFields.includes(sortBy)) {
        throw new BadRequestException('Invalid sort field');
      }
      qb.orderBy(`category.${sortBy}`, order || 'ASC');
    }

    qb.skip((page - 1) * limit).take(limit);

    const [data, total] = await qb.getManyAndCount();

    return {
      data,
      total,
      page,
      lastPage: Math.ceil(total / limit),
    };
  }

  async findOne(id: number) {
    return this.categoriesRepository.findOne({ where: { id } });
  }

  async create(createCategoryDto: { name: string }): Promise<Category> {
    const existingCategory = await this.categoriesRepository.findOne({
      where: { name: createCategoryDto.name },
    });
    if (existingCategory) {
      throw new BadRequestException('Category with this name already exists');
    }
    const category = this.categoriesRepository.create({
      name: createCategoryDto.name,
      slug: slugify(createCategoryDto.name),
    });
    return this.categoriesRepository.save(category);
  }

  async remove(id: number) {
    const category = await this.categoriesRepository.findOne({ where: { id } });
    if (!category) {
      throw new NotFoundException('Category not found');
    }
    await this.categoriesRepository.softDelete(id);
    return { message: 'Category deleted successfully' };
  }
}
