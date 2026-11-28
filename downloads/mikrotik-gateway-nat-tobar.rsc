# =====================================================================
# STUDI KASUS 2: KONFIGURASI MIKROTIK GATEWAY, DHCP & FIREWALL NAT
# Oleh: Tobar Raihan (XI TKJ 2 - SMKN 1 Tambelang)
# =====================================================================

/system identity set name=GW-MIKROTIK-TKJ

# 1. Konfigurasi IP Address WAN & LAN
/ip address add address=192.168.1.2/24 interface=ether1 comment="WAN-ISP"
/ip address add address=192.168.50.1/24 interface=ether2 comment="LAN-LOKAL"

# 2. Default Route & DNS Cache
/ip route add dst-address=0.0.0.0/0 gateway=192.168.1.1
/ip dns set servers=8.8.8.8,1.1.1.1 allow-remote-requests=yes

# 3. DHCP Server untuk Klien LAN
/ip pool add name=pool-lan ranges=192.168.50.10-192.168.50.200
/ip dhcp-server add name=dhcp-lan interface=ether2 address-pool=pool-lan disabled=no
/ip dhcp-server network add address=192.168.50.0/24 gateway=192.168.50.1 dns-server=192.168.50.1

# 4. Firewall NAT Masquerade & Proteksi Dasar Input
/ip firewall nat add chain=srcnat out-interface=ether1 action=masquerade comment="NAT Internet"
/ip firewall filter add chain=input connection-state=established,related action=accept
/ip firewall filter add chain=input in-interface=ether1 protocol=icmp action=drop comment="Blokir Ping dari WAN"
