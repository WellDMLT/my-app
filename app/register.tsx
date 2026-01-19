import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import React from 'react';
import { Input } from '@/components/ui/input';
import { Eye, EyeClosed, Mail, User } from 'lucide-react-native';
import { Button } from '@/components/ui/button';
import { useAuthActions } from '@convex-dev/auth/react';
import { useRouter } from 'expo-router';
import { ErrorMessage } from '@/components/ErrorMessage';

export default function Register() {
  const { signIn } = useAuthActions();
  const router = useRouter();

  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const handleRegister = async () => {
    setError('');
    
    // Validações
    if (!name.trim()) {
      setError('Por favor, insira seu nome');
      return;
    }
    
    if (!email.trim()) {
      setError('Por favor, insira seu email');
      return;
    }
    
    if (!password) {
      setError('Por favor, insira uma senha');
      return;
    }
    
    if (password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres');
      return;
    }
    
    if (password !== confirmPassword) {
      setError('As senhas não coincidem');
      return;
    }

    setLoading(true);
    
    try {
      await signIn('password', {
        name,
        email,
        password,
        flow: 'signUp',
      });
      
      router.replace('/(tabs)');
    } catch (error: any) {
      console.log(error.message);
      setError(error.message || 'Erro ao criar conta. Tente novamente.');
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
            Criar Conta
          </Text>
          <Text className="text-muted-foreground text-base">
            Preencha os dados para criar sua conta
          </Text>
        </View>

        {/* Form */}
        <View className="w-full">
          {/* Name Input */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-foreground mb-2">Nome</Text>
            <View className="flex-row items-center rounded-2xl border border-border bg-card px-4 py-3">
              <User className="mr-3 text-muted-foreground" size={20} />
              <Input
                value={name}
                onChangeText={setName}
                textContentType="name"
                autoComplete="name"
                placeholder="Seu nome completo"
                className="ml-2 flex-1 border-0 bg-transparent p-0 text-foreground"
              />
            </View>
          </View>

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
              <EyeClosed className="mr-3 text-muted-foreground" size={20} />
              <Input
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                textContentType="password"
                placeholder="Mínimo 6 caracteres"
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

          {/* Confirm Password Input */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-foreground mb-2">
              Confirmar Senha
            </Text>
            <View className="flex-row items-center rounded-2xl border border-border bg-card px-4 py-3">
              <EyeClosed className="mr-3 text-muted-foreground" size={20} />
              <Input
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirmPassword}
                textContentType="password"
                placeholder="Digite a senha novamente"
                className="ml-2 flex-1 border-0 bg-transparent p-0 text-foreground"
              />
              <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                {showConfirmPassword ? (
                  <Eye className="text-muted-foreground" size={20} />
                ) : (
                  <EyeClosed className="text-muted-foreground" size={20} />
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* Error Message */}
          <ErrorMessage message={error} />

          {/* Register Button */}
          <Button 
            onPress={handleRegister} 
            className="rounded-xl mb-4"
            disabled={loading}
          >
            <Text className="text-primary-foreground font-semibold">
              {loading ? 'Criando conta...' : 'Criar Conta'}
            </Text>
          </Button>

          {/* Login Link */}
          <View className="flex-row justify-center items-center">
            <Text className="text-muted-foreground">Já tem uma conta? </Text>
            <TouchableOpacity onPress={() => router.back()}>
              <Text className="text-primary font-semibold">Entrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
