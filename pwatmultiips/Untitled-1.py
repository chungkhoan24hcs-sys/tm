def fibSum(n):
    a = 1
    b = 1
    total = 0
    count = 0
    n = 3

    while count < n:
        total += a
        a, b = b, a + b
        count +=1
    return total