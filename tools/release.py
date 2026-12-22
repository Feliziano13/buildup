#!/usr/bin/env python3
"""Neue Version veröffentlichen:  python3 tools/release.py 1.1.0 "Was ist neu"
Aktualisiert Versionsnummer, Changelog, Service-Worker-Cache und version.json."""
import sys,re,json,subprocess,os
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(root)
if len(sys.argv)<3 or not re.fullmatch(r'\d+\.\d+\.\d+',sys.argv[1]):
    sys.exit('Aufruf: python3 tools/release.py 1.1.0 "Neuerungen"')
v,notes=sys.argv[1],sys.argv[2]
u=open('js/update.js').read()
u=re.sub(r'BU\.VERSION="[^"]*"','BU.VERSION="%s"'%v,u,count=1)
u=u.replace('BU.CHANGELOG=[','BU.CHANGELOG=[["%s",%s],'%(v,json.dumps(notes,ensure_ascii=False)),1)
open('js/update.js','w').write(u)
s=open('sw.js').read();s=re.sub(r'var VERSION="[^"]*"','var VERSION="buildup-%s"'%v,s,count=1);open('sw.js','w').write(s)
json.dump({"version":v,"notes":notes},open('version.json','w'),ensure_ascii=False)
print('Version',v,'bereit. Lade jetzt den Ordnerinhalt neu hoch (siehe ANLEITUNG.md).')
