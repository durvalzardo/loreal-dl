<script lang="ts">
  import Button from '$lib/components/Button/Button.svelte';
  import Input from '$lib/components/Form/Input/Input.svelte';
  import { INDIRECT_ROLE_ID, login } from '$lib/services/auth';
  import { goto } from '$app/navigation';
  import { PUBLIC_API_URL } from '$env/static/public';
  import { syncCollections } from '$lib/services/sync';
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import { post } from '$lib/services/api';
  import { getUserProfile } from '$lib/services/profile';

  const version = import.meta.env.APP_VERSION;
  let loginStep = $state<'email' | 'password' | 'sso'>('email');
  let isLoading = $state(false);
  let userCredentials = $state({
    email: '',
    password: ''
  });
  let error = $state('');

  onMount(async () => {
    if (page?.url?.searchParams?.has('continue')) {
      isLoading = true;
      window.localStorage.setItem('sso', '1');
      await post('auth/refresh', { mode: 'session' })
        .then(async (res) => {
          if (res) {
            await syncCollections();
            await goto('/');
          }
        })
        .catch(() => window.localStorage.removeItem('sso'))
        .finally(() => (isLoading = false));
    }
  });

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    error = '';
    isLoading = true;
    const email = userCredentials.email;
    const isLoreal = checkEmailLoreal();
    const redirect = (path: string) => {
      window.location.href = `${PUBLIC_API_URL}${path}`;
    };
    if (isLoreal && loginStep === 'sso') {
      const ssoRedirect = 'https://guiaexec-dpgp.loreal.com.br/login?continue=';
      redirect(`/auth/login/azure?redirect=${encodeURIComponent(ssoRedirect)}`);
      isLoading = false;
    } else if (loginStep === 'password' && userCredentials.password) {
      try {
        const response = await login(email, userCredentials.password);
        if (response.access_token) {
          const profile = await getUserProfile().catch((e) => console.error(e));
          const isIndirect = profile?.role === INDIRECT_ROLE_ID;

          window.localStorage.setItem('role', isIndirect ? 'indirect' : 'direct');

          await syncCollections();
          await goto('/');
          isLoading = false;
        }
      } catch (e) {
        loginStep = 'email';
        error = 'Credenciais inválidas!';
        isLoading = false;
        userCredentials.password = '';
      }
    }
    isLoading = false;
  };

  const checkEmailLoreal = () => {
    if (!userCredentials.email) return;
    const match = '@loreal.com';
    const email = userCredentials.email;
    const isLoreal = email.endsWith(match);
    if (isLoreal) {
      loginStep = 'sso';
    } else {
      loginStep = 'password';
      document.getElementById('email')?.focus();
    }
    return isLoreal;
  };
</script>

<svelte:head>
  <title>Login - Guia de Execução de PDV</title>
  <meta name="description" content="Guia de Execução de PDV" />
</svelte:head>

<div class="bg-sand-light text-gray-deep relative flex w-full flex-1 flex-col justify-center">
  <div class="flex flex-col items-center p-8 md:max-w-96 md:self-center">
    <h1 class="font-royale px-6 pt-6 pb-3 text-center text-3xl text-balance md:px-0 md:pb-8">
      Guia de Execução de PDV
    </h1>
    <form class="flex w-full flex-col gap-y-2" onsubmit={handleSubmit}>
      <label for="email" hidden>E-mail</label>
      {#if loginStep === 'email'}
        <Input
          id="email"
          name="email"
          type="email"
          autocomplete="username"
          placeholder="E-mail"
          required
          bind:value={userCredentials.email}
          class="placeholder:text-gray-deep py-3"
        />
        {#if error}
          <p class="text-xs text-red-500">{error}</p>
        {/if}
        <Button
          loading={isLoading}
          title="Avançar"
          name="login"
          type="submit"
          class="border-gray-dark w-32 self-center border bg-white text-black"
        >
          Avançar</Button
        >
      {/if}
      {#if loginStep === 'password'}
        <label for="password" hidden>Password</label>
        <Input
          id="password"
          name="password"
          type="password"
          autocomplete="current-password"
          placeholder="Senha"
          required
          bind:value={userCredentials.password}
          class="placeholder:text-gray-deep py-3"
        />
        <a href="/" class="text-gray-dark text-right text-xs">Esqueceu sua senha?</a>
        <Button
          loading={isLoading}
          title="Login"
          name="login"
          type="submit"
          class="border-gray-dark w-32 self-center border bg-white text-black">Entrar</Button
        >
      {/if}
    </form>
    <a href="/" class="font-essentielle-bold py-4">Começar agora</a>
  </div>
  <div class="absolute bottom-2 w-full text-center text-xs">
    {version}
  </div>
</div>
