import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  Delete,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('calculate')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  calculate(@Body() createUserDto: CreateUserDto) {
    return this.usersService.calculateAndSave(createUserDto);
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id);
  }
  @Delete()
  delete(@Body('id') id: number) {
    return this.usersService.delete(id);
  }
}
