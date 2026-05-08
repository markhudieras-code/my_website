import { Controller, Get, Post, Body } from '@nestjs/common';
import {UsersService} from './users.service';

@Controller('users')
export class UsersController {
constructor(private readonly userservice: UsersService){}

 @Get('db')
  async checkdatabase(): Promise<string> {
    return await this.userservice.checkdb();
  }
@Post('users')
async insert(@Body() body: {name: string; email: string}){  // <- this code is the entry to insert data  
  return await this.userservice.insert(body);
}
}