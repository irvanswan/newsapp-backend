import * as argon2 from 'argon2';

// Password helper centralizes hashing configuration
export class PasswordHelper {
  static async hashPassword(plainText: string): Promise<string> {
    if (!plainText) {
      throw new Error('Password is required for hashing');
    }

    return argon2.hash(plainText, {
      type: argon2.argon2id,
      memoryCost: 2 ** 16,
      timeCost: 3,
      parallelism: 1,
    });
  }

  static async verifyPassword(hash: string, plainText: string): Promise<boolean> {
    if (!hash || !plainText) {
      throw new Error('Hash and password are required for verification');
    }

    return argon2.verify(hash, plainText);
  }
}
