import { injectable } from 'inversify';
import { UserInputDto } from "../dto/user.input.dto";
import { UserRepository } from "../repository/user.repository";
import { User } from '../domain/user.entity';
import { bcryptService } from "../../auth/adapters/bcrypt.service";
import { BadRequestException } from "../../core/exceptions/bad-request.exception";
import { NotFoundException } from "../../core/exceptions/not-found.exception";
import { createUserEntity } from "../types/user.factory";
import { UserWithId } from '../domain/user.entity';

@injectable()
export class UserServices {
  constructor(
      private readonly userRepository:UserRepository 
  ){}

  async create(dto: UserInputDto): Promise<string> {
  const { login, password, email } = dto;
  const existingUser = await this.userRepository.findByLoginOrEmail(login, email);

  if (existingUser) {
    const field = existingUser.email === email ? 'email' : 'login';
    throw new BadRequestException([
      { message: `${field} should be unique`, field },
    ]);
  }

  const passwordHash = await bcryptService.generateHash(password);
  const newUser = createUserEntity({
    login,
    email,
    passwordHash,
    isConfirmed: true,
  });

  return this.userRepository.create(newUser);
}
    

    async delete(id:string):Promise<void>{
      const isDeleted =await this.userRepository.deleteById(id)
      if (!isDeleted) {
                 throw new NotFoundException('User not found');
             }
    }


    async findByid(id:string):Promise<UserWithId|null>{
      const foundUser = await this.userRepository.findById(id)
      if (!foundUser){
            throw new NotFoundException('User not found')
        }
      return foundUser  
    }


    async findByEmail(email:string):Promise<User|null>{
      const foundUser = await this.userRepository.findByLoginOrEmail(email, email)
      return foundUser  
    }


      async findByLoginOrEmail(login:string,email:string):Promise<User|null>{
      const foundUser = await this.userRepository.findByLoginOrEmail(login, email)
      return foundUser  
    }


    async findByConfirmationCode(code:string){
      const foundUser = await this.userRepository.findByConfirmationCode(code)
      return foundUser
    }


    async activateUser(id:string):Promise<boolean>{
      const isActivated = await this.userRepository.activateUser(id)
      return isActivated
    }

    async refreshCode(email:string, code: string, expDate: Date):Promise<boolean>{
      const isRefreshed = await this.userRepository.refreshCode(email, code, expDate)
      return isRefreshed
    }
 


    
}