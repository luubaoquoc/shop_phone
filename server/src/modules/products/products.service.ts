import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brand } from 'src/modules/brands/entities/brand.entity';
import { Category } from 'src/modules/categories/entities/category.entity';
import { CreateProductDto } from 'src/modules/products/dto/create-product.dto';
import { Product } from 'src/modules/products/entities/product.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,
    @InjectRepository(Brand)
    private readonly brandsRepository: Repository<Brand>,
    @InjectRepository(Category)
    private readonly categoriesRepository: Repository<Category>,
  ) {}

  findAll(): Promise<Product[]> {
    return this.productsRepository.find({
      relations: ['category', 'brand'],
    });
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.productsRepository.findOne({
      where: { id },
      relations: ['category', 'brand'],
    });
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    return product;
  }

  async create(productData: CreateProductDto): Promise<Product> {
    const category = await this.categoriesRepository.findOne({
      where: { id: productData.categoryId },
    });
    const brand = await this.brandsRepository.findOne({
      where: { id: productData.brandId },
    });

    if (!category) {
      throw new NotFoundException('Category not found');
    }
    if (!brand) {
      throw new NotFoundException('Brand not found');
    }
    const newProduct = this.productsRepository.create({
      name: productData.name,
      price: productData.price,
      description: productData.description,
      stock: productData.stock,
      imageUrl: productData.imageUrl,
      category,
      brand,
    });
    return this.productsRepository.save(newProduct);
  }
}
