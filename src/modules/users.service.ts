import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../database/entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { DeleteResult } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async calculateAndSave(createUserDto: CreateUserDto): Promise<User> {
    const result = createUserDto.number * 100;

    const calculation = this.usersRepository.create({
      inputNumber: createUserDto.number,
      result: result,
    });

    return await this.usersRepository.save(calculation);
  }

  async findAll(): Promise<User[]> {
    return await this.usersRepository.find();
  }

  async findOne(id: number): Promise<User | null> {
    return await this.usersRepository.findOne({ where: { id } });
  }
  async delete(id: number): Promise<DeleteResult> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`Usuário com id ${id} não encontrado`);
    }
    return await this.usersRepository.delete(id);
  }
}
