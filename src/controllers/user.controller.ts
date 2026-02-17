import { LoginUserDto, RegisterNewUserDto } from "@/dto/user.dto";
import { UserService } from "@/services/user.service";
import { Body, Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiBody, ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiTags } from "@nestjs/swagger";
import { JwtAuthGuard } from "@/guards/jwt-auth.guard";
import type { AuthenticatedRequest } from "@/interfaces/user.interface";
import { HttpResponse } from "@/helpers/response.helper";

@ApiTags('user')
@Controller('/user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @ApiOperation({ summary: 'Register a new user account' })
  @ApiCreatedResponse({ description: 'User registered successfully' })
  @ApiBody({ type: RegisterNewUserDto })
  @Post('/register')
  async registerUser(
    @Body() data: RegisterNewUserDto,
  ): Promise<HttpResponse> {
    return this.userService.registerUser(data);
  }

  @ApiOperation({ summary: 'Authenticate a user and receive a JWT' })
  @ApiOkResponse({ description: 'User authenticated successfully' })
  @ApiBody({ type: LoginUserDto })
  @Post('/login')
  async loginUser(
    @Body() data: LoginUserDto,
  ): Promise<HttpResponse> {
    return this.userService.loginUser(data);
  }

  @ApiOperation({ summary: 'Retrieve authenticated user details' })
  @ApiOkResponse({ description: 'Authenticated user details returned' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('/me')
  async getUser(@Req() req: AuthenticatedRequest): Promise<HttpResponse> {
    return this.userService.getUser(req.user);
  }
}