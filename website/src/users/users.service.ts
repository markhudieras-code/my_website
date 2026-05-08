import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';  
import { Users } from './users.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersService {
     constructor(
   @InjectRepository(Users)
   private usersRepo: Repository<Users>,
    private dataSource: DataSource
  ) {}
     
  async checkdb(): Promise <string>{
    if(!this.dataSource.isInitialized){
      await this.dataSource.initialize();
    }
  return 'Database connected successfully';
  }
 async insert(data: {name:string; email:string}){
    const user = this.usersRepo.create(data);
  await this.usersRepo.save(user);

  }

}