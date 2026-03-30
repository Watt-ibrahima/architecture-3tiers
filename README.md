# Déploiement d’une architecture réseau 3-tiers virtualisée
Description

Ce projet consiste à mettre en place une architecture 3-tiers comprenant :

Une passerelle/firewall (VM1)
Un serveur Web (VM2)
Un serveur de base de données (VM3)

L’objectif est de simuler une infrastructure d’entreprise avec une segmentation réseau LAN/DMZ et des règles de sécurité strictes.

Architecture
LAN : 192.168.10.0/24 (Base de données)
DMZ : 192.168.100.0/24 (Serveur Web)
Firewall : NAT + iptables

Technologies utilisées
- Linux (Ubuntu)
- iptables (Firewall)
- Nginx (Reverse proxy)
- Node.js (Application Web)
- MySQL (Base de données)

Sécurité
- Accès Web autorisé depuis l’extérieur via NAT
- Accès BD uniquement depuis le serveur Web
- Isolation du serveur BD
- Blocage des accès non autorisés

Validation
- Accès Web depuis l’extérieur : OK
- Communication Web → BD : OK
- Accès BD externe : Bloqué
- Isolation réseau : OK

Organisation des fichiers
- firewall/ : script iptables
- web/nginx/ : configuration Nginx
- web/nodejs/ : application Node.js
- database/ : script SQL pour la base
- yaml/ : fichiers Netplan YAML des VMs
- install.sh : script d’installation des services
- README.md : documentation du projet
