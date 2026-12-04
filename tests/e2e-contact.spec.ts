import {test} from '../fixtures/fixture_pageObject';
import testData from '../testData/register.json';

test('Visitor can submit the contact form', async ({contact}) => {
    await contact.open();
    await contact.submitMessage({
        firstName: testData.firstName,
        lastName: testData.lastName,
        email: `${testData.firstName.toLowerCase()}.${testData.lastName.toLowerCase()}@gmail.com`,
        subject: 'Customer service',
        message: 'Please help me with an order I placed for Combination Pliers. The quantity I need is two.',
    });
});
