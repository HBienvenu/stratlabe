<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ config('app.name') }} - Confirmez votre identité</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f8f9fa;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
        }

        .card-container {
            width: 90%;
            max-width: 800px;
        }

        .card {
            background-color: #ffffff;
            border: 1px solid #dddddd;
            border-radius: 10px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            padding: 20px;
            box-sizing: border-box;
            text-align: center;
        }

        .card img {
            max-width: 100%;
            height: auto;
            margin-bottom: 20px;
            border-radius: 10px;
        }

        .card h1 {
            color: #333333;
            margin-top: 0;
        }

        .card p {
            color: #555555;
            line-height: 1.6;
        }

        .button {
            display: inline-block;
            padding: 10px 20px;
            font-size: 16px;
            color: #fff;
            background-color: #007bff;
            border-radius: 5px;
            text-decoration: none;
            margin-top: 20px;
            transition: background-color 0.3s;
        }

        .button:hover {
            background-color: #0056b3;
        }

        .card hr {
            border: none;
            border-top: 1px solid #dddddd;
            margin: 20px 0;
        }

        .background-color1 {
            "background-color :  #3a82db

        }
    </style>
</head>

<body>
    @php
        // Intègre une image locale dans le mail
        $cid = $message->embed($imagePath);
    @endphp

    <div style="font-family: Arial, sans-serif; text-align: center; background-color: #f8f9fa; padding: 30px;">
        <div style="background-color: #ffffff; max-width: 600px; margin: 0 auto; border-radius: 10px; box-shadow: 0 2px 6px rgba(0,0,0,0.1); padding: 20px;">
            <img src="{{ $cid }}" alt="logo" height="120" width="200" style="margin-bottom: 20px;">

            <h1 style="color: #333;">Code de vérification de l'adresse email</h1>

            <p style="font-size: 16px; color: #555;">
                Bonjour <strong>{{ $user->name }}</strong>,
            </p>

            <p style="font-size: 16px; color: #555;">
                Votre code de vérification est :
            </p>

            <h2 style="background-color: #007bff; color: #fff; display: inline-block; padding: 10px 20px; border-radius: 6px;">
                {{ $code }}
            </h2>

            <p style="font-size: 16px; color: #555; margin-top: 30px;">
                Merci d’utiliser l’application <strong>{{ config('app.name') }}</strong>.
            </p>

            <p style="color: #777; margin-top: 20px;">Cordialement,</p>
            <p style="font-weight: bold;">L’équipe {{ config('app.name') }}</p>

            <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
            <p style="color: #999; font-size: 13px;">
                &copy; {{ date('Y') }} Tous droits réservés.
            </p>
        </div>
    </div>
</body>

</html>
