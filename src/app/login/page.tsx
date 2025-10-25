'use client';

import { AuthForm } from '@/components/auth/AuthForm';
import { useAuth } from '@/firebase';
import { initiateEmailSignIn, initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function LoginPage() {
  const auth = useAuth();
  const router = useRouter();

  const handleLogin = async (data: any) => {
    if (!auth) return;
    initiateEmailSignIn(auth, data.email, data.password);
    router.push('/');
  };
  
  const handleAnonymousLogin = () => {
    if (!auth) return;
    initiateAnonymousSignIn(auth);
    router.push('/');
  }

  return (
    <div className="container mx-auto flex min-h-full items-center justify-center py-12">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">Welcome Back</CardTitle>
          <CardDescription>Sign in to your TasteHub account</CardDescription>
        </CardHeader>
        <CardContent>
          <AuthForm mode="login" onSubmit={handleLogin} />
          <div className="mt-4 text-center text-sm">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="underline">
              Sign up
            </Link>
          </div>
          <div className="mt-6 flex items-center justify-center">
            <div className="flex-grow border-t border-muted-foreground"></div>
            <span className="mx-4 flex-shrink text-xs uppercase text-muted-foreground">Or continue as guest</span>
            <div className="flex-grow border-t border-muted-foreground"></div>
          </div>
          <Button variant="outline" className="mt-6 w-full" onClick={handleAnonymousLogin}>
            Sign in Anonymously
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
