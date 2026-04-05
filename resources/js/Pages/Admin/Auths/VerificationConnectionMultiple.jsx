// resources/js/Pages/Auth/VerificationConnectionMultiple.jsx
import { useForm, usePage } from '@inertiajs/react';

export default function VerificationConnectionMultiple({ token, status, noVerify }) {

    const { data, setData, post, processing, errors } = useForm({
        code: '',
        verification_token: token,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('do.verification.connection.multiple'));
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <div className="bg-white shadow-2xl rounded-2xl w-[400px] p-8 text-center">

                <img
                    src="/images/logo/site_logo.png"
                    alt="Bienvenue sur l'application AppSchool"
                    className="w-40 mx-auto mb-6"
                />

                <h1 className="font-bold text-blue-700 mb-4 text-xl">
                    Vérification d'accès
                </h1>

                <p className="text-gray-600 text-md mb-6">
                    Veuillez saisir le code que vous avez reçu par email
                </p>

                {/* Messages session */}
                {(status || noVerify) && (
                    <h4 className={`text-center mb-4 ${status ? 'text-blue-600' : 'text-red-600'}`}>
                        {status ?? noVerify}
                    </h4>
                )}

                <form onSubmit={submit}>

                    {/* Input code */}
                    <div className="mb-4">
                        <input
                            type="text"
                            name="code"
                            value={data.code}
                            onChange={e => setData('code', e.target.value)}
                            placeholder="Entrer le code ici"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700"
                        />
                        {errors.code && (
                            <p className="text-red-500 text-sm mt-1">{errors.code}</p>
                        )}
                    </div>

                    {/* Bouton */}
                    <div className="mt-3">
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 disabled:opacity-50"
                        >
                            {processing ? 'Vérification...' : 'Vérifier'}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}