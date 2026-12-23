"""Contrôle indépendant des résultats 3 × 3 du TIPE."""
from itertools import product


def minimum(board):
    return min(
        sum(cell ^ switches[i // 3] ^ switches[3 + i % 3]
            for i, cell in enumerate(board))
        for switches in product((0, 1), repeat=6)
    )


if __name__ == "__main__":
    assert minimum((1, 0, 0, 0, 1, 0, 0, 0, 0)) == 2
    assert minimum((1, 0, 1, 0, 1, 0, 1, 0, 1)) == 0
    worst = max(minimum(board) for board in product((0, 1), repeat=9))
    assert worst == 2
    print("512 plateaux vérifiés. Pire minimum :", worst)
