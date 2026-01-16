function App() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center">

            <div className="bg-white p-8 rounded-2xl shadow-2xl w-[350px]">
                <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
                    Вхід у систему
                </h1>

                <div className="space-y-4">

                    <input
                        type="email"
                        placeholder="Email"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <input
                        type="password"
                        placeholder="Пароль"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition">
                        Увійти
                    </button>

                    <p className="text-center text-sm text-gray-500">
                        Немає акаунту? <span className="text-indigo-600 cursor-pointer hover:underline">Зареєструватись</span>
                    </p>

                </div>
            </div>

        </div>
    )
}

export default App
