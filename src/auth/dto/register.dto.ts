import { CreateUserDto } from '../../user/dto/create-user.dto.js';

/** Inscription : username, email et password (le rôle est toujours `user`). */
export class RegisterDto extends CreateUserDto {}
