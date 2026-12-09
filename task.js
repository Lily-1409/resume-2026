function getCountSubArray(numbers, k) {
    const map = new Map()
    map.set(0,1) //пустой префикс - встречался один раз, прописываем так - так как не можем обратиться к prefix[-1]

    let prefix = 0
    let count = 0

    for(let i = 0; i<length-1; i++) {
        prefix +=nums[i] // накапливаем префиксную сумму

        const complement = prefix - k

        if(map.has(complement)){
            count +=map.get(complement)
        }

        map.set(prefix, (map.get(prefix) || 0) + 1)
    }

    return count
}