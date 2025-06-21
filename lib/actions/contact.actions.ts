
export function sendEmail(data: { message: string; fullName: string; email: string; user?: string | undefined; }) {
    const apiEndpoint = '/api/email';

    fetch(apiEndpoint, {
        method: 'POST',
        body: JSON.stringify(data),
    })
        .then((res) => res.json())
        .then((response) => {
            console.log(response.message);
        })
        .catch((err) => {
            console.log(err);
        });
}