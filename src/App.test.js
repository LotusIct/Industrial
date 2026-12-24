import {render,screen,fireEvent} from '@testing-library/react';
import App,{contexts,compareSelection,explorationText} from './App';
beforeEach(()=>{window.location.hash='/';window.scrollTo=jest.fn()});
test('all three contexts have conceptual boundaries',()=>{
 expect(contexts).toHaveLength(3);expect(contexts.every(c=>c.boundary.startsWith('Não'))).toBe(true);
});
test('comparison accepts valid lens and deduplicates known contexts',()=>{
 expect(compareSelection(['ambientes','ambientes','wrong','fragrancias'],'scope').map(x=>x.id)).toEqual(['ambientes','fragrancias']);
 expect(compareSelection(['ambientes'],'wrong')).toEqual([]);expect(compareSelection(null,'scope')).toEqual([]);
});
test('export requires two contexts and carries boundaries',()=>{
 expect(explorationText(['ambientes'],'question')).toBe('');
 const text=explorationText(['alimentos','fragrancias'],'evidence');
 expect(text).toContain('Evidências necessárias');expect(text).toContain('Limite: Não indica ingredientes');expect(text).toContain('Não é estudo experimental');
});
test('homepage states conceptual scope and no experimental results',()=>{
 render(<App/>);expect(screen.getByRole('heading',{level:1,name:/Aromas, ideias & perguntas/i})).toBeInTheDocument();
 expect(screen.getByText('Resultados experimentais')).toBeInTheDocument();expect(screen.getByText(/Este projeto não representa um laboratório/)).toBeInTheDocument();
});
test('preselection, lens switching and required minimum work',()=>{
 window.location.hash='/comparar?contexto=fragrancias';render(<App/>);
 expect(screen.getByRole('checkbox',{name:/Fragrâncias/})).toBeChecked();expect(screen.getByRole('checkbox',{name:/Ambientes/})).toBeChecked();
 fireEvent.click(screen.getByRole('radio',{name:/Evidências necessárias/}));expect(screen.getByRole('heading',{name:'Evidências necessárias'})).toBeInTheDocument();
 fireEvent.click(screen.getByRole('checkbox',{name:/Ambientes/}));expect(screen.getByText('Selecione mais um contexto.')).toBeInTheDocument();
 expect(screen.queryByRole('button',{name:'Baixar caderno TXT'})).not.toBeInTheDocument();
 fireEvent.click(screen.getByRole('button',{name:'Restaurar seleção'}));expect(screen.getByRole('button',{name:'Baixar caderno TXT'})).toBeInTheDocument();
});
test('glossary search ignores accent',()=>{
 window.location.hash='/glossario';render(<App/>);fireEvent.change(screen.getByRole('searchbox'),{target:{value:'evidencia'}});
 expect(screen.getByText('Evidência',{selector:'dt'})).toBeInTheDocument();
});
