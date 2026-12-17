import { injectable } from 'inversify';
import { UserServices } from "../application/user.service";
import { UserQueryRepository } from "../repository/users.query.repository";
import { Response } from "express";
import { RequestWithBody,RequestWithQuery,RequestWithParams } from "../../core/types/request_types";
import { UserInputDto } from "../dto/user.input.dto";
import { UserViewModel } from "../dto/user.view.model";
import { HttpStatus } from "../../core/types/http-statuses";
import { errorsHandler } from "../../core/exceptions/errors-handler";
import { UserQueryInput } from "./input/user-query.input";
import { buildUserPagination } from "./output/user-list-paginated-output";

@injectable()
export class UsersController{
    constructor(
        private readonly userService: UserServices,
        private readonly usersQueryRepository:UserQueryRepository
    ){}

    createUserHandler = async(req:RequestWithBody<UserInputDto>, res: Response<UserViewModel>) =>{
    try{
        const result = await this.userService.create(req.body);
        const userPostModel = await this.usersQueryRepository.findByIdOrFail(result)
        res.status(HttpStatus.Created).send(userPostModel)
    
        }catch (e: unknown) {
            errorsHandler(e, res);
        }
    }

    getUserListHandler = async(req: RequestWithQuery<UserQueryInput>, res: Response)=> {
        try {
            const queryInput = req.query
            const {mappedUsers, totalCount} = await this.usersQueryRepository.findMany(queryInput)
    
            const response = buildUserPagination(
                mappedUsers,
                totalCount,
                queryInput.pageNumber,
                queryInput.pageSize
            )
            
        res.status(HttpStatus.Ok).send(response)
    }
    catch (e: unknown) {
          errorsHandler(e, res);
    }
    
    } 

    deleteUserHandler = async(req: RequestWithParams<{id:string}>, res: Response) =>
    {
        try {
            await this.userService.delete(req.params.id)
            res.sendStatus(HttpStatus.NoContent)
        }catch (e: unknown) {
                        errorsHandler(e, res);
    }
    }
}