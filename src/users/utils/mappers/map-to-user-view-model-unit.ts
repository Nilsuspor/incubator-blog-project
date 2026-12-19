import { UserWithId } from "../../domain/user.entity";
import { UserViewModel } from "../../dto/user.view.model";

export function mapToUserViewModel(user:UserWithId):UserViewModel{
    return {
        id: user._id.toString(),
        login: user.login,
        email: user.email,
        createdAt: user.createdAt
    }
}