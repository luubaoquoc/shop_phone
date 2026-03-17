import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Product } from 'src/modules/products/entities/product.entity';

@Entity()
export class Brand {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  name!: string;

  @Column({ nullable: true })
  logo!: string;

  @OneToMany(() => Product, (product) => product.brand)
  products!: Product[];
}
