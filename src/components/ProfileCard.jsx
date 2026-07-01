import {useState, useEffect } from "react";

function profileCard() {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setProfile({
                name: "Ada Lovelace",
                email: "ada@xample.com",
                city: "London",
            });

            setLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return <h2>Loading...</h2>;
    }

    return (
        <div>
            <h2>Profile Card</h2>

            <p>Name: {profile.name}</p>
            <p>Email: {profile.email}</p>
            <p>City: {profile.city}</p>
        </div>
    );
}
export default profileCard;
