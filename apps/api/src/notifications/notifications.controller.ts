import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Query,
  UseGuards,
} from "@nestjs/common";
import { NotificationsService } from "./notifications.service";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { CurrentUser } from "../auth/decorators/current-user.decorator";
import { NotificationsQueryDto } from "./dto/notifications-query.dto";

@UseGuards(JwtAuthGuard)
@Controller("notifications")
export class NotificationsController {
  constructor(
    private readonly notificationsService: NotificationsService,
  ) {}

  @Get()
  getNotifications(
    @CurrentUser() user: { userId: string },
    @Query() query: NotificationsQueryDto,
  ) {
    return this.notificationsService.getNotifications(
      user.userId,
      query.limit,
      query.offset,
    );
  }

  @Get("unread-count")
  getUnreadCount(@CurrentUser() user: { userId: string }) {
    return this.notificationsService.getUnreadCount(user.userId);
  }

  @Patch(":id/read")
  markAsRead(
    @CurrentUser() user: { userId: string },
    @Param("id") id: string,
  ) {
    return this.notificationsService.markAsRead(user.userId, id);
  }

  @Post("read-all")
  markAllAsRead(@CurrentUser() user: { userId: string }) {
    return this.notificationsService.markAllAsRead(user.userId);
  }
}
