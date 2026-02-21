import axios from "axios";

export async function getUserProfilePicApi(formData) {
    try {
        // Log FormData contents for debugging (can't stringify directly)
        for (const pair of formData.entries()) {
            console.log('formData field:', pair[0], pair[1]);
        }

        const { data } = await axios.put('https://linked-posts.routemisr.com/users/upload-photo', formData, {
            headers: {
                token: localStorage.getItem('token')
            },
        })
        console.log('upload response:', data);
        return data;
    }
    catch (err) {
        if (err.response) {
            console.error('upload error response:', err.response.status, err.response.data)
            return err.response.data
        }
        console.error('upload error:', err.message)
        return { error: err.message }
    }
}