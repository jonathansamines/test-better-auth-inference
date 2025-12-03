import { betterAuth } from 'better-auth';
import { admin } from 'better-auth/plugins';

const auth = betterAuth({
    plugins: [admin()],
    emailAndPassword: {
        enabled: true
    },
});

async function test() {
    const response = await auth.api.listUsers({
        headers: new Headers(),
        query: { limit: 10 },
    });

    console.log(response.total);
}

test();