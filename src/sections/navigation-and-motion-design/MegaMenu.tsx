import { Link } from 'react-router-dom';
import { Mascot } from '../shared/Mascot';
import type { Menu } from './menus';

export function MegaMenu({ menu, close }: { menu: Menu; close: () => void }) {
    return (
        <div className={`mega mega-${menu.id}`}>
            {menu.columns.map(col => (
                <div className="menu-column" key={col.heading}>
                    <div className="column-title">{col.heading}</div>
                    {col.items.map(item => {
                        const body = (
                            <>
                                {item.thumb ? (
                                    <span className="thumb" style={{ background: item.thumb.bg }}>
                                        <Mascot id={item.thumb.id} size={74} />
                                    </span>
                                ) : (
                                    <span className="menu-icon">{item.icon}</span>
                                )}
                                <span>
                                    <span className="item-title">{item.title}</span>
                                    <span className="item-description">{item.text}</span>
                                </span>
                            </>
                        );
                        const className = `menu-item ${item.thumb ? 'with-image' : ''}`;
                        return item.href.startsWith('/') ? (
                            <Link key={item.title} to={item.href} className={className} onClick={close}>{body}</Link>
                        ) : (
                            <a key={item.title} href={item.href} className={className} onClick={close}>{body}</a>
                        );
                    })}
                </div>
            ))}
        </div>
    );
}
