<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>Admin - {{ config('app.name', 'Laravel') }}</title>

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=inter:400,500,600,700&display=swap" rel="stylesheet" />

    <!-- Tailwind -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        lightning: {
                            blue: '#0176D3',
                            bg: '#f3f2f2',
                            text: '#080707',
                            navText: '#181818'
                        }
                    }
                }
            }
        }
    </script>
</head>
<body class="bg-lightning-bg font-sans text-sm text-lightning-text antialiased">
    <div class="min-h-screen flex flex-col">
        <!-- Top Header - Utility Bar -->
        <header class="bg-white border-b border-gray-200 h-12 flex items-center justify-between px-4 z-30 relative">
            <div class="flex items-center space-x-4">
                <button class="text-gray-500 hover:text-gray-700">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                </button>
                <div class="flex items-center text-xs font-semibold text-gray-600 bg-gray-100 px-2 py-1 rounded">
                    <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M12 5l7 7-7 7"></path></svg>
                    Sandbox (DevCap)
                </div>
            </div>

            <div class="flex-1 max-w-2xl px-8">
                <div class="relative">
                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg class="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    </div>
                    <input 
                        type="text" 
                        placeholder="Search..." 
                        class="block w-full pl-10 pr-3 py-1.5 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-lightning-blue focus:border-lightning-blue sm:text-sm"
                    >
                </div>
            </div>

            <div class="flex items-center space-x-3">
                <button class="text-gray-500 hover:text-lightning-blue p-1">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                </button>
                <button class="text-gray-500 hover:text-lightning-blue p-1">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </button>
                <button class="text-gray-500 hover:text-lightning-blue p-1">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                </button>
                
                <!-- Profile Dropdown -->
                <div class="relative ml-2">
                    <form method="POST" action="{{ route('logout') }}" id="logout-form" class="hidden">
                        @csrf
                    </form>
                    <button onclick="document.getElementById('logout-form').submit()" class="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center border border-blue-200 overflow-hidden cursor-pointer" title="Cerrar Sesión">
                        <svg class="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path></svg>
                    </button>
                </div>
            </div>
        </header>

        <!-- Main Navigation Bar -->
        <nav class="bg-white border-b border-gray-300 shadow-sm z-20 relative">
            <div class="flex px-4 h-14 items-center">
                <!-- App Logo/Name -->
                <div class="flex items-center mr-8">
                    <svg class="w-6 h-6 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20"><path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
                    <span class="text-lg font-bold text-lightning-navText">Sales</span>
                </div>

                <!-- Navigation Tabs -->
                <div class="flex space-x-1 h-full pt-2">
                    <a href="{{ route('admin.dashboard') }}" class="flex items-center px-4 h-full border-b-[3px] font-medium text-[13px] {{ request()->routeIs('admin.dashboard') ? 'border-lightning-blue text-lightning-blue' : 'border-transparent text-lightning-navText hover:text-lightning-blue hover:bg-gray-50' }}">
                        Home
                    </a>

                    <div class="flex items-center h-full border-b-[3px] font-medium text-[13px] {{ request()->routeIs('admin.products.*') ? 'border-lightning-blue text-lightning-blue' : 'border-transparent text-lightning-navText hover:text-lightning-blue hover:bg-gray-50' }}">
                        <a href="{{ route('admin.products.index') }}" class="px-4 h-full flex items-center">
                            Products
                        </a>
                        <button class="px-2 h-full flex items-center border-l border-transparent hover:border-gray-200">
                            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                        </button>
                    </div>

                    <div class="flex items-center h-full border-b-[3px] font-medium text-[13px] {{ request()->routeIs('admin.categories.*') ? 'border-lightning-blue text-lightning-blue' : 'border-transparent text-lightning-navText hover:text-lightning-blue hover:bg-gray-50' }}">
                        <a href="{{ route('admin.categories.index') }}" class="px-4 h-full flex items-center">
                            Categories
                        </a>
                        <button class="px-2 h-full flex items-center border-l border-transparent hover:border-gray-200">
                            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                        </button>
                    </div>
                </div>
            </div>
        </nav>

        <!-- Workspace Content -->
        <main class="flex-1 w-full mx-auto p-4 z-10 relative">
            @if(session('success'))
                <div class="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">
                    <span class="block sm:inline">{{ session('success') }}</span>
                </div>
            @endif
            @if(session('error'))
                <div class="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                    <span class="block sm:inline">{{ session('error') }}</span>
                </div>
            @endif

            {{ $slot }}
        </main>
    </div>
</body>
</html>
