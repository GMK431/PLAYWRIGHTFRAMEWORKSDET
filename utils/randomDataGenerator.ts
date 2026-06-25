import { faker } from '@faker-js/faker';

export class randomDataGenerator {

    static generateFirstName() {
        return faker.person.firstName(); // generates random person names

    }

    static generateLastName() {
        return faker.person.lastName();

    }

    static generateFullName() {
        return faker.person.fullName();

    }

    static generateEmail() {
        return faker.internet.email();

    }

    static generateTelephone() {
        return faker.phone.number();
    }

    static generateUsername() {
        return faker.internet.username();
    }
    static generatePassword() {
        return faker.internet.password();
    }

    static generateCountry() {
        return faker.location.country();
    }

    static generateState() {
        return faker.location.state();
    }

    static generateCity() {
        return faker.location.city();
    }

    static generatePin() {
        return faker.location.zipCode();
    }

    static generateAddress() {
        return faker.location.streetAddress();
    }

    static generateRandomLengthPassword(length: number = 10) {
        return faker.internet.password({ length })
    }
}