import { registerDecorator, ValidationOptions, ValidationArguments } from 'class-validator';

export class ValidatorHelper {
  static Match(property: string, validationOptions?: ValidationOptions) {
    return function (object: Record<string, any>, propertyName: string) {
      registerDecorator({
        name: 'Match',
        target: object.constructor,
        propertyName,
        constraints: [property],
        options: validationOptions,
        validator: {
          validate(value: any, args: ValidationArguments) {
            const [relatedPropertyName] = args.constraints;
            return (
              value ===
              (args.object as Record<string, any>)[relatedPropertyName]
            );
          },
        },
      });
    };
  }
}
