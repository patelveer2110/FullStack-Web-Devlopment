import React, { useState, useEffect } from "react";
// import "./App.css"; // or wherever your CSS file is located

const Greeting = () => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [date, setDate] = useState(new Date());
    const [feedback, setFeedback] = useState({
        excellent: 0,
        good: 0,
        average: 0,
        poor: 0
    });
    const [userVotes, setUserVotes] = useState(0);

    // Update live time every second
    useEffect(() => {
        const timer = setInterval(() => {
            setDate(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Simulate random feedback every 2 seconds
    useEffect(() => {
        const feedbackTypes = ["excellent", "good", "average", "poor"];
        const interval = setInterval(() => {
            const randomType = feedbackTypes[Math.floor(Math.random() * feedbackTypes.length)];
            setFeedback(prev => ({
                ...prev,
                [randomType]: prev[randomType] + 1
            }));
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    const vote = (type) => {
        setFeedback(prev => ({
            ...prev,
            [type]: prev[type] + 1
        }));
        setUserVotes(prev => prev + 1);
    };

    const increment = () => setUserVotes(prev => prev + 1);
    const decrement = () => setUserVotes(prev => (prev > 0 ? prev - 1 : 0));
    const reset = () => setUserVotes(0);
    const incrementByFive = () => setUserVotes(prev => prev + 5);

    return (
        <div className="card">
            {/* Greeting Section */}
            <div style={{ marginBottom: "20px" }}>
                <label>First Name: </label>
                <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                />
                <label style={{ marginLeft: "10px" }}>Last Name: </label>
                <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                />
                <h1>Welcome, {firstName} {lastName}!</h1>
            </div>

            {/* Live Clock */}
            <div style={{ marginBottom: "20px" }}>
                <h2>Current Date and Time:</h2>
                <p>{date.toLocaleDateString()} {date.toLocaleTimeString()}</p>
            </div>

            {/* Feedback Panel */}
            <div style={{ marginBottom: "20px" }}>
                <h3>How was your experience?</h3>
                <button onClick={() => vote("excellent")}>Excellent</button>
                <button onClick={() => vote("good")}>Good</button>
                <button onClick={() => vote("average")}>Average</button>
                <button onClick={() => vote("poor")}>Poor</button>

                <h4>Feedback Summary:</h4>
                <p>Excellent: {feedback.excellent}</p>
                <p>Good: {feedback.good}</p>
                <p>Average: {feedback.average}</p>
                <p>Poor: {feedback.poor}</p>
            </div>

            {/* User Vote Counter */}
            <div>
                <h3>Your Feedback Submissions: {userVotes}</h3>
                <button onClick={increment}>Increment</button>
                <button onClick={decrement}>Decrement</button>
                <button onClick={reset}>Reset</button>
                <button onClick={incrementByFive}>Increment by 5</button>
            </div>
        </div>
    );
};

export default Greeting;
