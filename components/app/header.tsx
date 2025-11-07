'use client';

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { LogOut, Settings, User, Languages, LayoutGrid, FileText } from 'lucide-react';
import Link from 'next/link';
import { useTranslation } from './translation-provider';
import AppIcon from '@/app/icon';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Menu } from 'lucide-react';
import React from 'react';

export const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { href: '/templates', label: 'Templates', icon: FileText },
  { href: '/account', label: 'Account', icon: Settings },
];

export default function Header() {
  const { t, setLanguage, language } = useTranslation();
  const pathname = usePathname();
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);

  const isActive = (path: string) => {
    if (path === '/dashboard') return pathname === path;
    return pathname.startsWith(path);
  };

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'Hindi' },
    { code: 'bn', name: 'Bengali' },
    { code: 'te', name: 'Telugu' },
    { code: 'mr', name: 'Marathi' },
    { code: 'ta', name: 'Tamil' },
  ];

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <Link href="/dashboard" className="flex items-center gap-2">
            <AppIcon className="w-8 h-8 text-primary" />
            <span className="font-bold text-lg text-foreground">LegalEase</span>
        </Link>
        <nav className="hidden md:flex items-center gap-2">
            {menuItems.map(item => (
                <Button key={item.href} asChild variant={isActive(item.href) ? "secondary" : "ghost"} size="sm">
                    <Link href={item.href}>
                       {t(item.label)}
                    </Link>
                </Button>
            ))}
        </nav>
      </div>

      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="hidden md:inline-flex">
              <Languages className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{t('Select Language')}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup value={language} onValueChange={setLanguage}>
              {languages.map((lang) => (
                <DropdownMenuRadioItem key={lang.code} value={lang.code}>
                  {lang.name}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full">
              <Avatar className="h-9 w-9">
                <AvatarImage
                  src="https://picsum.photos/seed/user/100/100"
                  alt="@user"
                />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{t('User')}</p>
                <p className="text-xs leading-none text-muted-foreground">
                  user@legalease.com
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
                <Link href="/account">
                    <User className="mr-2 h-4 w-4" />
                    <span>{t('Profile')}</span>
                </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/account">
                <Settings className="mr-2 h-4 w-4" />
                <span>{t('Settings')}</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut className="mr-2 h-4 w-4" />
              <span>{t('Log out')}</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
                 <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-5 w-5" />
                </Button>
            </SheetTrigger>
            <SheetContent side="left">
                 <div className="flex items-center gap-2 mb-6">
                    <AppIcon className="w-8 h-8 text-primary" />
                    <span className="font-bold text-lg text-foreground">LegalEase</span>
                </div>
                <nav className="flex flex-col gap-2">
                    {menuItems.map(item => (
                        <Button key={item.href} asChild variant={isActive(item.href) ? "secondary" : "ghost"} className="justify-start" onClick={() => setIsSheetOpen(false)}>
                            <Link href={item.href}>
                               <item.icon className="mr-2 h-4 w-4" />
                               {t(item.label)}
                            </Link>
                        </Button>
                    ))}
                </nav>
            </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
