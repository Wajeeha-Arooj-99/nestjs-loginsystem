import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';
import { User } from 'src/users/user.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  findAll() {
    return this.productsRepository.find({ relations: ['user'] });
  }

  findOne(id: number) {
    return this.productsRepository.findOne({
      where: { id },
      relations: ['user'],
    });
  }

  async create(product: Partial<Product>, userId: number) {
    const user = await this.usersRepository.findOne({ where: { id: userId } });
    const newProduct = this.productsRepository.create({
        ...product,
    user: user ?? undefined,
  });
    return this.productsRepository.save(newProduct);
}


  update(id: number, product: Partial<Product>) {
    return this.productsRepository.update(id, product);
  }

  remove(id: number) {
    return this.productsRepository.delete(id);
  }
}
