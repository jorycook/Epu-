import io,sys
p='notes/G2-grammar-reference.md'
s=io.open(p,encoding='utf-8').read()
old_a="**U7 · -na 'por favor'.** Ver §1. **M**\n\n"
old_b="**U8 · Imperativo, -ke/-py, ani, -ndive.** Ver §1. -ndive se escribe separado; su forma breve *-ndi* va unida. Ejemplos: *eju orendive* 'vení con nosotros' [J:blog]; *che aiko che ru ha che sy ndive* 'vivo con mis padres' [J:hk]; *túvandi* [UNA]. **A**\n"
assert s.count(old_a)==1 and s.count(old_b)==1, (s.count(old_a), s.count(old_b))
new_a="**U7 · ndive 'con'.** Después de un nombre va suelta: *che aiko che ru ha che sy ndive* 'vivo con mis padres' [J:hk]. Con che, nde y ha'e va unida y cambia: *chendive*, *nendive*, *hendive* (14, 19 y 126 líneas en los textos; «che ndive», «nde ndive» y «ha'e ndive», ninguna); igual *orendive* (*eju orendive* 'vení con nosotros' [J:blog]), *ñanendive* y *penendive*. Su forma breve *-ndi* va unida: *túvandi* [UNA]. **A**\n\n"
new_b="**U8 · Imperativo, -ke/-py, ani.** Ver §1. **A**\n\n**U8 · -na 'por favor'.** Ver §1. **M**\n"
s=s.replace(old_a,new_a).replace(old_b,new_b)
io.open(p,'w',encoding='utf-8').write(s)
print('ok')
