# 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
from __future__ import annotations

from dataclasses import dataclass
from typing import TYPE_CHECKING, Any, Callable

if TYPE_CHECKING:
    from tkinter import ttk

    from zonetrading_server.ui.app import UiContext


@dataclass(frozen=True)
class TabSpec:
    key: str
    title_key: str
    factory: Callable[["ttk.Notebook", "UiContext"], Any]
