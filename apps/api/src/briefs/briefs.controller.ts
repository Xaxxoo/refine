import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
} from "@nestjs/common";
import { BriefsService } from "./briefs.service";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { CurrentUser } from "../auth/decorators/current-user.decorator";
import { CreateBriefDto } from "./dto/create-brief.dto";
import { UpdateBriefDto } from "./dto/update-brief.dto";

@UseGuards(JwtAuthGuard)
@Controller("briefs")
export class BriefsController {
  constructor(private readonly briefsService: BriefsService) {}

  @Post()
  create(
    @CurrentUser() user: { userId: string },
    @Body() dto: CreateBriefDto,
  ) {
    return this.briefsService.createBrief(user.userId, dto);
  }

  @Get()
  findAll(@CurrentUser() user: { userId: string }) {
    return this.briefsService.getBriefs(user.userId);
  }

  @Get(":id")
  findOne(
    @CurrentUser() user: { userId: string },
    @Param("id") id: string,
  ) {
    return this.briefsService.getBrief(user.userId, id);
  }

  @Patch(":id")
  update(
    @CurrentUser() user: { userId: string },
    @Param("id") id: string,
    @Body() dto: UpdateBriefDto,
  ) {
    return this.briefsService.updateBrief(user.userId, id, dto);
  }

  @Delete(":id")
  remove(
    @CurrentUser() user: { userId: string },
    @Param("id") id: string,
  ) {
    return this.briefsService.deleteBrief(user.userId, id);
  }

  @Post(":id/activate")
  activate(
    @CurrentUser() user: { userId: string },
    @Param("id") id: string,
  ) {
    return this.briefsService.setActiveBrief(user.userId, id);
  }
}
