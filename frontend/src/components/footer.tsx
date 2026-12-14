import React from 'react'
import { NavLink } from 'react-router'

export default function Footer() {
    return (
        <footer className="bg-black text-white">
            {/* Section principale */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                    <div>
                        <NavLink to="/" className="text-2xl font-bold text-green-600">
                            VotreLogo
                        </NavLink>
                        <p className="mt-4 text-gray-400 text-sm leading-relaxed">
                            Description courte de votre entreprise ou site web.
                            Une phrase qui résume votre activité.
                        </p>
                    </div>

                    {/* Colonne 2 - Navigation */}
                    <div>
                        <h3 className="text-lg font-semibold text-green-600 mb-4">
                            Navigation
                        </h3>
                        <ul className="space-y-2">
                            <li>
                                <NavLink to="/" className="text-gray-400 hover:text-green-600 transition-colors text-sm">
                                    Accueil
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/a-propos" className="text-gray-400 hover:text-green-600 transition-colors text-sm">
                                    À propos
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/services" className="text-gray-400 hover:text-green-600 transition-colors text-sm">
                                    Services
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/contact" className="text-gray-400 hover:text-green-600 transition-colors text-sm">
                                    Contact
                                </NavLink>
                            </li>
                        </ul>
                    </div>

                    {/* Colonne 3 - Liens utiles */}
                    <div>
                        <h3 className="text-lg font-semibold text-green-600 mb-4">
                            Liens utiles
                        </h3>
                        <ul className="space-y-2">
                            <li>
                                <NavLink to="/blog" className="text-gray-400 hover:text-green-600 transition-colors text-sm">
                                    Blog
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/faq" className="text-gray-400 hover:text-green-600 transition-colors text-sm">
                                    FAQ
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/mentions-legales" className="text-gray-400 hover:text-green-600 transition-colors text-sm">
                                    Mentions légales
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/politique-confidentialite" className="text-gray-400 hover:text-green-600 transition-colors text-sm">
                                    Politique de confidentialité
                                </NavLink>
                            </li>
                        </ul>
                    </div>

                    {/* Colonne 4 - Contact */}
                    <div>
                        <h3 className="text-lg font-semibold text-green-600 mb-4">
                            Contact
                        </h3>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li>
                                <span className="block text-white font-medium">Adresse</span>
                                123 Rue de l'Exemple, 75000 Paris
                            </li>
                            <li>
                                <span className="block text-white font-medium">Email</span>
                                <a href="mailto:contact@exemple.com" className="hover:text-green-600 transition-colors">
                                    contact@exemple.com
                                </a>
                            </li>
                            <li>
                                <span className="block text-white font-medium">Téléphone</span>
                                <a href="tel:+33123456789" className="hover:text-green-600 transition-colors">
                                    +33 1 23 45 67 89
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Barre inférieure */}
            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-400 text-sm">
                            © 2026 VotreLogo. Tous droits réservés.
                        </p>
                        <div className="flex gap-6">
                            <NavLink
                                to="/mentions-legales"
                                className="text-gray-400 hover:text-green-600 transition-colors text-sm"
                            >
                                Mentions légales
                            </NavLink>
                            <NavLink
                                to="/politique-confidentialite"
                                className="text-gray-400 hover:text-green-600 transition-colors text-sm"
                            >
                                Confidentialité
                            </NavLink>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
