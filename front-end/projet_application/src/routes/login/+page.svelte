<script lang="ts">
    import { preventDefault } from "svelte/legacy"

    import "../../styles/global.css"
    import Button from "../../Components/Inputs/Button.svelte"
    import Link from "../../Components/Inputs/Link.svelte"
    import type { Login } from "../../Models/Login"
    import { POST } from "../../ts/api"
    import * as yup from "yup"
    import { extractErrors } from "../../ts/utils"
    import { logIn } from "../../lib/tokenLib"
    import type { User } from "../../Models/User"

    const schema = yup.object().shape({
        email: yup
            .string()
            .required("Entrer un courriel")
            .email("Le courriel n'est pas valide"),
        password: yup.string().required("Le mot de passe est requis"),
    })

    let errors: Login = $state({
        email: "",
        password: "",
    })

    let form: Login = $state({
        email: "",
        password: "",
    })

    const handleSubmit = async () => {
        try {
            // `abortEarly: false` to get all the errors
            schema.validateSync(form, { abortEarly: false })
            errors = {
                email: "",
                password: "",
            }
            try {
                try {
                    const response = await POST<Login, User>(
                        "/auth/login",
                        form,
                        false,
                    )
                    await logIn(response.data)
                } catch (err: any) {
                    if (err.name == 403) {
                        errors = {
                            email: "",
                            password: "Compte désactivé",
                        }
                    } else {
                        throw err
                    }
                }
            } catch (error) {
                errors = {
                    email: "",
                    password: "Courriel ou mot de passe invalide",
                }
            }
        } catch (err: any) {
            errors = extractErrors(err)
        }
    }
</script>

<section>
    <div class="login">
        <h1>Authentification</h1>
        <form onsubmit={preventDefault(handleSubmit)} class="login-form">
            <label for="email">Nom d'utilisateur</label>
            <input
                type="text"
                class="input-login"
                id="email"
                name="email"
                bind:value={form.email}
            />
            <p class="errors-input">
                {#if errors.email}{errors.email}{/if}
            </p>
            <label for="password">Mot de passe</label>
            <input
                type="password"
                class="input-login"
                id="password"
                name="password"
                bind:value={form.password}
            />
            <p class="errors-input">
                {#if errors.password}{errors.password}{/if}
            </p>
            <Button text="Se connecter" submit={true} />
            <div class="submit">
                <Link href="forgotPassword" text="Mot de passe oublié ?" />
            </div>
            <Link href="register" text="Créer un utilisateur" />
        </form>
    </div>
</section>

<style scoped>
    @import "../../styles/login.css";
</style>
