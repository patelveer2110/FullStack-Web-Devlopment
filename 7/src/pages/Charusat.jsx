const Charusat = () => {
    return (
        <div className="flex flex-col items-center justify-start min-h-screen bg-gray-100 pt-24 px-6">
            <h1 className="text-4xl font-bold mb-4 text-blue-700">Welcome to Charusat</h1>
            <p className="text-lg text-gray-700 text-center max-w-2xl mb-10">
                Charotar University of Science and Technology (CHARUSAT) is a leading private university located in Gujarat, India. 
                It is known for its excellence in engineering, science, management, and health sciences education.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full">
                <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
                    <h3 className="text-xl font-semibold mb-2 text-blue-600">Engineering Programs</h3>
                    <p className="text-gray-600">
                        CHARUSAT offers top-tier engineering degrees through CSPIT and DEPSTAR, with specializations in CSE, IT, EC, and more.
                    </p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
                    <h3 className="text-xl font-semibold mb-2 text-blue-600">Campus Life</h3>
                    <p className="text-gray-600">
                        A vibrant and green campus with modern facilities, hostels, sports grounds, and student clubs for holistic development.
                    </p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
                    <h3 className="text-xl font-semibold mb-2 text-blue-600">Research & Innovation</h3>
                    <p className="text-gray-600">
                        Encouraging students and faculty to pursue impactful research in fields like AI, healthcare, robotics, and more.
                    </p>
                </div>
            </div>

            {/* CTA */}
            <div className="mt-16 text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Ready to explore more?</h2>
                <p className="text-gray-600 mb-4">Visit the official CHARUSAT website to learn more about programs, admissions, and campus life.</p>
                <a
                    href="https://www.charusat.ac.in"
                    target="_blank"
                    className="inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
                >
                    Visit Website
                </a>
            </div>
        </div>
    );
};

export default Charusat;
