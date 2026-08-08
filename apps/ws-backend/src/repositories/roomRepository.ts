import { RoomRole, RoomStatus } from "@repo/db";
import type { RoomId, UserId } from "@repo/shared-types";

import { prisma } from "../config/prisma.js";

type CreateRoomData = {
  name: string;
  passwordHash: string;
  ownerId: UserId;
};
type UpdateRoomData = {
  name?: string;
  passwordHash?: string;
};
async function createRoom({ name, passwordHash, ownerId }: CreateRoomData) {
  return prisma.room.create({
    data: {
      name,
      passwordHash,
      ownerId,

      members: {
        create: {
          userId: ownerId,
          role: RoomRole.OWNER,
        },
      },
    },
  });
}

async function findRoomById(roomId: RoomId) {
  return prisma.room.findUnique({
    where: {
      id: roomId,
    },
  });
}

async function addMember(roomId: RoomId, userId: UserId, role: RoomRole) {
  return prisma.roomMember.create({
    data: {
      roomId,
      userId,
      role,
    },
  });
}

async function findMembership(roomId: RoomId, userId: UserId) {
  return prisma.roomMember.findUnique({
    where: {
      roomId_userId: {
        roomId,
        userId,
      },
    },
  });
}

async function deactivateRoom(roomId: RoomId) {
  return prisma.room.update({
    where: {
      id: roomId,
    },
    data: {
      status: RoomStatus.INACTIVE,
    },
  });
}

async function activateRoom(roomId: RoomId) {
  return prisma.room.update({
    where: {
      id: roomId,
    },
    data: {
      status: RoomStatus.ACTIVE,
    },
  });
}
async function updateRoom(roomId: RoomId, data: UpdateRoomData) {
  return prisma.room.update({
    where: {
      id: roomId,
    },
    data,
  });
}
export const roomRepository = {
  createRoom,
  findRoomById,
  addMember,
  findMembership,
  deactivateRoom,
  activateRoom,
  updateRoom,
};
