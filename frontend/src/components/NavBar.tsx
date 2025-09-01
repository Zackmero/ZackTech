"use client";

import Link from "next/link";

export default function NavBar() {
    return (
        <nav>
            <div>
                <Link href="/" className="text-xl font-bold">
                    Zack Tech
                </Link>

                <div className="space-x-6">
                    <Link href="/" className="hover:underline">
                        Home
                    </Link>

                    <Link href="/servicios" className="hover:underline">
                        Servicios
                    </Link>

                    <Link href="/contacto" className="hover:underline">
                        Contacto
                    </Link>
                </div>

            </div>
        </nav>
    );
}