const Depstar = () => {
    return (
        <div className="flex flex-col items-center justify-start min-h-screen bg-gray-100 pt-24 px-6">
    <h1 className="text-4xl font-bold mb-4 text-blue-700">Welcome to DEPSTAR</h1>
    <p className="text-lg text-gray-700 text-center max-w-2xl mb-10">
        Devang Patel Institute of Advance Technology and Research (DEPSTAR) is one of CHARUSAT’s most innovative institutes,
        offering high-quality education in modern computing disciplines.
    </p>

    {/* List of Programs */}
    <div className="bg-white rounded-lg shadow-md p-6 w-full max-w-3xl">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Programs Offered</h2>
        <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <a href="/cse"><li>Computer Science & Engineering (CSE)</li></a>
            <li>Computer Engineering (CE)</li>
            <li>Information Technology (IT)</li>
        </ul>
    </div>
</div>

    );
};

export default Depstar;
