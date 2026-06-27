import { Permission } from "node-appwrite";
import { questionAttachmentBucket } from "../name";
import { storage } from "./config";

const globalForStorage = global as unknown as {
  storageSetupPromise?: Promise<any>;
};

export default async function getOrCreateStorage() {
  if (!globalForStorage.storageSetupPromise) {
    globalForStorage.storageSetupPromise = (async () => {
      try {
        await storage.getBucket({
          bucketId: questionAttachmentBucket,
        });
        console.log("Storage Connected");
      } catch (error) {
        try {
          await storage.createBucket({
            bucketId: questionAttachmentBucket,
            name: questionAttachmentBucket,
            permissions: [
              Permission.read("any"),
              Permission.create("users"),
              Permission.update("users"),
              Permission.delete("users"),
            ],
            fileSecurity: false,
            allowedFileExtensions: ["jpg", "png", "gif", "jpeg", "webp", "heic"],
          });

          console.log("Storage Created");
          console.log("Storage Connected");
        } catch (innerError) {
          console.error("Error creating storage:", innerError);
          globalForStorage.storageSetupPromise = undefined;
          throw innerError;
        }
      }
    })();
  }

  return globalForStorage.storageSetupPromise;
}

