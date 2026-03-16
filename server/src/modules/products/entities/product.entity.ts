import { Category } from 'src/modules/categories/entities/category.entity';
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  price!: number;

  @Column()
  description!: string;

  @Column()
  brand!: string;

  @Column()
  stock!: number;

  @Column()
  imageUrl!: string;

  @ManyToOne(() => Category, (category) => category.products)
  category!: Category;

  @Column()
  createdAt!: Date;
}
