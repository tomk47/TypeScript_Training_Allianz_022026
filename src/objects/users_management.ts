import { User } from "./user";

// src/objects/users_management.ts
const adminUser = new User("admin", "admin", 36);
adminUser.logUser();
// adminUser.role;

const customerUser = new User("pepa23", "123456", 19);
customerUser.logUser();