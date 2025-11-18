import type express from "express";
export declare function createUser(req: express.Request, res: express.Response): Promise<void>;
export declare function getAllUsers(req: express.Request, res: express.Response): Promise<void>;
export declare function getUserById(req: express.Request, res: express.Response): Promise<express.Response<any, Record<string, any>> | undefined>;
export declare function deleteUser(req: express.Request, res: express.Response): Promise<express.Response<any, Record<string, any>> | undefined>;
export declare function updateUser(req: express.Request, res: express.Response): Promise<express.Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=user.controller.d.ts.map