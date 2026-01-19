import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import React from 'react';
import { Input } from '@/components/ui/input';
import { Eye, EyeClosed, Key, Mail } from 'lucide-react-native';
import { Button } from '@/components/ui/button';
import { useAuthActions } from '@convex-dev/auth/react';
import { useRouter } from 'expo-router';
import { ErrorMessage } from '@/components/ErrorMessage';

export default function Login() {
  const { signIn } = useAuthActions();
  const router = useRouter();

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const handleLogin = async () => {
    setError('');
    
    if (!email.trim() || !password) {
      setError('Por favor, preencha todos os campos');
      return;
    }

    setLoading(true);
    
    try {
      await signIn('password', {
        email,
        password,
        flow: 'signIn',
      });

      router.replace('/(tabs)');
    } catch (error: any) {
      console.log(error.message);
      setError('Email ou senha incorretos. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView 
      className="flex-1 bg-background"
      contentContainerStyle={{ flexGrow: 1 }}
    >
      <View className="p-6 flex-1 justify-center">
        {/* Header */}
        <View className="mb-8">
          <Text className="text-3xl font-bold text-foreground mb-2">
            Bem vindo(a)
          </Text>
          <Text className="text-muted-foreground text-base">
            Entre com suas credenciais para continuar
          </Text>
        </View>

        {/* Form */}
        <View className="w-full">
          {/* Email Input */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-foreground mb-2">Email</Text>
            <View className="flex-row items-center rounded-2xl border border-border bg-card px-4 py-3">
              <Mail className="mr-3 text-muted-foreground" size={20} />
              <Input
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                textContentType="emailAddress"
                autoComplete="email"
                autoCapitalize="none"
                placeholder="seu@email.com"
                className="ml-2 flex-1 border-0 bg-transparent p-0 text-foreground"
              />
            </View>
          </View>

          {/* Password Input */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-foreground mb-2">Senha</Text>
            <View className="flex-row items-center rounded-2xl border border-border bg-card px-4 py-3">
              <Key className="mr-3 text-muted-foreground" size={20} />
              <Input
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                textContentType="password"
                placeholder="Sua senha"
                className="ml-2 flex-1 border-0 bg-transparent p-0 text-foreground"
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                {showPassword ? (
                  <Eye className="text-muted-foreground" size={20} />
                ) : (
                  <EyeClosed className="text-muted-foreground" size={20} />
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* Error Message */}
          <ErrorMessage message={error} />

          {/* Forgot Password Link */}
          <TouchableOpacity className="mb-4">
            <Text className="text-primary text-sm text-right">Esqueceu sua senha?</Text>
          </TouchableOpacity>

          {/* Login Button */}
          <Button 
            onPress={handleLogin} 
            className="rounded-xl mb-4"
            disabled={loading}
          >
            <Text className="text-primary-foreground font-semibold">
              {loading ? 'Entrando...' : 'Entrar'}
            </Text>
          </Button>

          {/* Register Link */}
          <View className="flex-row justify-center items-center">
            <Text className="text-muted-foreground">Não tem uma conta? </Text>
            <TouchableOpacity onPress={() => router.push('/register')}>
              <Text className="text-primary font-semibold">Criar conta</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
